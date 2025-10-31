export interface User {
    user_id: number;
    first_name: string | null;
    last_name: string | null;
    gender: string | null;
    date_of_birth: Date | string | null;
    religion: string | null;
    email: string | null;
    password: string | null;
    status: string | null;
    mobile_no: string | null;
    profile_createdby: number | null;
    marital_status: string | null;
    cast: string | null;
    height: string | null;
    education: string | null;
    city: number | null;
    occupation: string | null;
    terms: boolean | null;
    role_id: number | null;
    user_image: string | null;
    age: number | null;
    userKaTaruf: string | null;
    userDiWohtiKaTaruf: string | null;
    call_status: string | null;
    created_date: Date | string | null;
    updated_date: Date | string | null;
    subscribtionStatus: string | null;
    subscribtionExpire: Date | string | null;
    subscribtionDate: string | null;
    connections: number | null;
    connectionsDescription: string | null;
    tiktokLink: string | null;
}

