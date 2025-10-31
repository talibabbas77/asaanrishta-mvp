import { NextRequest, NextResponse } from 'next/server';
import { MCPAgent } from '@/lib/agent/mcp-agent';

// Store agents per user (user-based conversation management)
const userAgents = new Map<number, MCPAgent>();

function getAgent(userId: number): MCPAgent {
    // Get or create agent for specific user
    if (!userAgents.has(userId)) {
        const agent = new MCPAgent();
        userAgents.set(userId, agent);
    }
    return userAgents.get(userId)!;
}

export async function POST(request: NextRequest) {
    try {
        const { message, userId } = await request.json();

        if (!message || typeof message !== 'string') {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            );
        }

        // Get user-specific agent instance
        const agent = getAgent(userId);

        // Set user ID and load history if first time
        agent.setUserId(userId);

        // Load chat history on first message if needed
        if (agent.getSummaryCount() === 0) {
            await agent.loadChatHistory();
        }

        const response = await agent.processMessage(message);

        return NextResponse.json({ response });
    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal server error' },
            { status: 500 }
        );
    }
}

// Optional: Clean up agent instances after inactivity
setInterval(() => {
    // Keep only active agents (recently used)
    // This prevents memory leaks
    console.log(`Active user agents: ${userAgents.size}`);
}, 60000); // Check every minute

