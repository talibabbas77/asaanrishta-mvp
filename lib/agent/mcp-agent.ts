import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "../db/mysql";

export class MCPAgent {
  private model: any;
  private conversationHistory: Array<{ role: string; content: string }> = [];
  private conversationSummaries: Array<string> = [];
  private messageCount: number = 0;
  private readonly SUMMARY_THRESHOLD = 10;
  private userId: number | null = null;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment variables");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
  }

  private isUrdu(text: string): boolean {
    // Check for Urdu characters
    const urduRegex = /[\u0600-\u06FF]/;
    return urduRegex.test(text);
  }

  private async executeDatabaseAction(
    action: string,
    params: any
  ): Promise<any> {
    try {
      switch (action) {
        case "search_users":
          // Filter out undefined values
          const cleanParams: any = {};
          Object.keys(params).forEach((key) => {
            if (params[key] !== undefined && params[key] !== null) {
              cleanParams[key] = params[key];
            }
          });
          return await db.searchUsers(cleanParams);

        case "search_by_email":
          return await db.searchByEmail(params.email || params);

        case "search_by_name":
          return await db.searchByName(params.name || params);

        case "get_user":
          return await db.getUserById(params.userId);

        case "get_all_users":
          return await db.getAllUsers(params.limit || 50);

        case "get_statistics":
          return await db.getStatistics();

        case "update_user":
          return await db.updateUser(params.userId, params.updates);

        case "create_user":
          return await db.createUser(params);

        case "custom_query":
          return await db.query(params.sql, params.params);

        default:
          throw new Error(`Unknown action: ${action}`);
      }
    } catch (error: any) {
      console.error("Database action error:", error);
      return { error: error.message };
    }
  }

  private isAdviceQuery(message: string): boolean {
    const lowerMessage = message.toLowerCase();
    const adviceKeywords = [
      "advice",
      "suggest",
      "recommend",
      "should i",
      "what do you think",
      "mashwara",
      "salah",
      "kya karun",
      "help me decide",
      "opinion",
      "guidance",
      "tips",
      "how to",
      "best way",
      "rahnumai",
    ];
    return adviceKeywords.some((keyword) => lowerMessage.includes(keyword));
  }

  private async parseUserIntent(
    message: string
  ): Promise<{ action: string; params: any } | null> {
    const lowerMessage = message.toLowerCase();

    // Skip DB queries for advice/general questions
    if (this.isAdviceQuery(message)) {
      return null;
    }

    // Email search - exact match only
    const emailMatch = message.match(
      /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/
    );
    if (emailMatch) {
      return { action: "search_by_email", params: { email: emailMatch[1] } };
    }

    // Age search
    const ageMatch = message.match(/(?:age|umr|aged)\s*(?:of|hai)?\s*(\d+)/i);
    if (ageMatch) {
      return { action: "search_users", params: { age: parseInt(ageMatch[1]) } };
    }

    // Gender search
    if (lowerMessage.match(/\b(male|mard|gents?|men|boy|larka)\b/)) {
      return { action: "search_users", params: { gender: "male" } };
    }
    if (lowerMessage.match(/\b(female|aurat|ladies|women|girl|larki)\b/)) {
      return { action: "search_users", params: { gender: "female" } };
    }

    // Statistics
    if (lowerMessage.match(/\b(statistic|count|how many|kitne|total)\b/)) {
      return { action: "get_statistics", params: {} };
    }

    // Profile viewing - specific patterns
    if (
      lowerMessage.match(
        /\b(show|display|dekh|find|search|profiles?|users?|rishta|rishtay)\b/
      )
    ) {
      const params: any = { limit: 10 };

      const ageInQuery = message.match(/(?:age|umr)\s*(?:of|hai)?\s*(\d+)/i);
      if (ageInQuery) params.age = parseInt(ageInQuery[1]);

      if (lowerMessage.match(/\b(male|mard)\b/)) params.gender = "male";
      if (lowerMessage.match(/\b(female|aurat)\b/)) params.gender = "female";

      return { action: "search_users", params };
    }

    return null;
  }

  private async summarizeConversation(): Promise<void> {
    if (this.conversationHistory.length === 0) return;

    try {
      const summaryPrompt = `You are summarizing a conversation for context preservation. Create a concise summary of this conversation in Pakistani Urdu/Roman Urdu style:

Conversation to summarize:
${this.conversationHistory
  .map((msg) => `${msg.role}: ${msg.content}`)
  .join("\n")}

Provide a brief, professional summary in Pakistani style that captures the key points, user queries, and any important information discussed.`;

      const result = await this.model.generateContent(summaryPrompt);
      const summary = result.response.text();

      this.conversationSummaries.push(summary);

      // Save summary to database if userId is set
      if (this.userId) {
        try {
          await db.saveConversationSummary(this.userId, summary);
          console.log("Summary saved to database");
        } catch (error) {
          console.error("Error saving summary to database:", error);
        }
      }

      // Save conversation history to database before trimming
      if (this.userId) {
        for (const message of this.conversationHistory) {
          try {
            await db.saveChatMessage(
              this.userId,
              message.role,
              message.content
            );
          } catch (error) {
            console.error("Error saving message to database:", error);
          }
        }
      }

      // Keep only the last 10 messages for immediate context
      this.conversationHistory = this.conversationHistory.slice(-10);
      this.messageCount = this.conversationHistory.length;

      console.log(
        `Conversation summarized. Total summaries: ${this.conversationSummaries.length}`
      );
    } catch (error) {
      console.error("Error summarizing conversation:", error);
    }
  }

  setUserId(userId: number): void {
    this.userId = userId;
  }

  async loadChatHistory(): Promise<void> {
    if (!this.userId) return;

    try {
      // Load conversation summaries from database (user-specific)
      const summaries = await db.getConversationSummaries(this.userId);
      this.conversationSummaries = summaries.map((s: any) => s.summary);

      // Load recent chat history (user-specific, most recent last)
      const chatHistory = await db.getChatHistory(this.userId, 20);
      // Reverse to get chronological order (oldest first)
      this.conversationHistory = chatHistory.reverse().map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      }));

      console.log(
        `User ${this.userId}: Loaded ${this.conversationSummaries.length} summaries and ${this.conversationHistory.length} messages`
      );
    } catch (error) {
      console.error(
        `Error loading chat history for user ${this.userId}:`,
        error
      );
    }
  }

  async processMessage(userMessage: string): Promise<string> {
    try {
      this.conversationHistory.push({ role: "user", content: userMessage });
      this.messageCount++;

      // Save user message to database immediately
      if (this.userId) {
        try {
          await db.saveChatMessage(this.userId, "user", userMessage);
        } catch (error) {
          console.error("Error saving user message:", error);
        }
      }

      // Summarize if we've reached the threshold
      if (this.messageCount >= this.SUMMARY_THRESHOLD) {
        await this.summarizeConversation();
        this.messageCount = 0;
      }

      // Detect language and context
      const isUrduMessage = this.isUrdu(userMessage);
      const isFirstMessage = this.conversationHistory.length === 1;
      const isAdviceRequest = this.isAdviceQuery(userMessage);

      // Parse user intent for database action
      const intent = await this.parseUserIntent(userMessage);

      let dbResult: any = null;
      if (intent) {
        console.log("DB Action:", intent.action, intent.params);
        try {
          dbResult = await this.executeDatabaseAction(
            intent.action,
            intent.params
          );
          console.log(
            "DB Result:",
            dbResult
              ? Array.isArray(dbResult)
                ? `${dbResult.length} results`
                : "Success"
              : "No result"
          );
        } catch (error: any) {
          console.error("Database action failed:", error);
          dbResult = { error: error.message };
        }
      }

      // Build concise context
      const recentContext = this.conversationHistory
        .slice(-4)
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join("\n");

      let prompt = `You are a professional AI assistant for Asaan Rishta (Pakistani matrimonial site). Be concise, friendly, and Islamic-oriented.

RULES:
- ${
        isFirstMessage
          ? 'Greet with "Assalam-o-Alaikum" ONCE'
          : "NO greeting - continue conversation"
      }
- ${isUrduMessage ? "Reply in Roman Urdu/Urdu" : "Reply in Pakistani English"}
- Keep responses SHORT (2-4 sentences max unless showing profiles)
- Use Islamic values in advice
- Be professional, not chatty
- Use minimal honorifics (avoid excessive "Janab", "InshaAllah")

${
  isAdviceRequest
    ? "USER NEEDS ADVICE - Provide Islamic-based matrimonial guidance briefly"
    : ""
}

${recentContext ? `Context:\n${recentContext}\n` : ""}
User: ${userMessage}`;

      if (dbResult && !dbResult.error) {
        if (Array.isArray(dbResult) && dbResult.length > 0) {
          // Filter valid profiles
          const validProfiles = dbResult.filter(
            (p) => p && (p.first_name || p.email) && p.age
          );

          if (validProfiles.length > 0) {
            const profileData = validProfiles.slice(0, 10).map((p) => ({
              name: `${p.first_name || ""} ${p.last_name || ""}`.trim(),
              age: p.age,
              gender: p.gender,
              education: p.education,
              occupation: p.occupation,
              city: p.city,
            }));

            prompt += `\n\nDB Results (${
              validProfiles.length
            } profiles):\n${JSON.stringify(
              profileData,
              null,
              2
            )}\n\nShow these profiles in bullet format with key details only.`;
          } else {
            prompt += `\n\nNo valid profiles found. Suggest: "Try different age/gender/city filters."`;
          }
        } else if (dbResult.totalUsers !== undefined) {
          prompt += `\n\nStats: ${JSON.stringify(
            dbResult
          )}\nShow brief summary.`;
        } else {
          prompt += `\n\nNo results. Suggest alternatives briefly.`;
        }
      } else if (dbResult && dbResult.error) {
        prompt += `\n\nDB Error. Say: "Database issue, try again or contact support."`;
      }

      const result = await this.model.generateContent(prompt);
      const response = result.response.text();

      this.conversationHistory.push({ role: "assistant", content: response });

      // Save assistant message to database
      if (this.userId) {
        try {
          await db.saveChatMessage(this.userId, "assistant", response);
        } catch (error) {
          console.error("Error saving assistant message:", error);
        }
      }

      return response;
    } catch (error: any) {
      console.error("Error in processMessage:", error);

      // Check if it's an API quota error
      if (error.message && error.message.includes("429")) {
        return `I apologize, but the AI service has exceeded its request limit. Please try again in a few minutes. Alternatively, you can search profiles directly in the database.`;
      }

      return `Sorry, I encountered an error: ${error.message}. Please try again or contact support.`;
    }
  }

  clearHistory() {
    this.conversationHistory = [];
    this.conversationSummaries = [];
    this.messageCount = 0;
  }

  getSummaryCount(): number {
    return this.conversationSummaries.length;
  }
}
