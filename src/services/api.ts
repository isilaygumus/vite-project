const api_url = "http://localhost:3000";

export async function api_fetch(
            endpoint: string,
            options: RequestInit = {}

){
    const token = localStorage.getItem("token");
    const response = await fetch(api_url + endpoint,{ 
        ...options,
        headers: {
            ...options.headers,
            Authorization: "Bearer " + token
        }
    });

    return response;
}

export async function api_fetch_auth(
    endpoint:string,
    user:{
        username:string;
        password:string;
    },
    options: RequestInit = {},
) {
    const response = await fetch(api_url + endpoint,{
        ...options,
        method:'POST',
        headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
    })
    return response;
}