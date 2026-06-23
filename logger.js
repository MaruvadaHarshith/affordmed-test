const axios = require("axios");
const https = require("https");
const Token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtYXJ1dmFkYWhhcnNoaXRoc2F0eWFyYXZpa3VtYXIuMjMuY3NkQGFuaXRzLmVkdS5pbiIsImV4cCI6MTc4MjE5NzM1MSwiaWF0IjoxNzgyMTk2NDUxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjhlYWMzYjItNjZlYS00MTY4LWFmYzQtZDg5MzA5NjMxM2I5IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibWFydXZhZGEgaGFyc2hpdGggc2F0eWEgcmF2aSBrdW1hciIsInN1YiI6ImJlZWI3YzY4LTIxNDMtNDc3OS04MTE4LTg3N2MwYmQ1OTY5MiJ9LCJlbWFpbCI6Im1hcnV2YWRhaGFyc2hpdGhzYXR5YXJhdmlrdW1hci4yMy5jc2RAYW5pdHMuZWR1LmluIiwibmFtZSI6Im1hcnV2YWRhIGhhcnNoaXRoIHNhdHlhIHJhdmkga3VtYXIiLCJyb2xsTm8iOiJhMjMxMjY1NTExNjUiLCJhY2Nlc3NDb2RlIjoiTVRxeGFyIiwiY2xpZW50SUQiOiJiZWViN2M2OC0yMTQzLTQ3NzktODExOC04NzdjMGJkNTk2OTIiLCJjbGllbnRTZWNyZXQiOiJzWk5ndWRjaEV6S1JYamNIIn0.7R2LRdWOioIRXiOOdq6pEiS_dWS5iGhzdTU0FsRPzGY";
async function Log(stack,level,packageName,message)
{
    try {
        const response = await axios.post(
            "http://4.224.186.213/evaluation-service/logs",
            {
                stack,
                level,
                package:packageName,
                message
            },
            {
                headers:{
                    Authorization: `Bearer ${Token}`,
                    "Content-Type": "application/json"
                }
            }
        );
        console.log("Log sent successfully:", response.data);
    }catch (error){
        console.error(error.response?.data || error.message);
    }
}
module.exports = Log;