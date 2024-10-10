import axiosLib from "axios";
import Cookie from "js-cookie";
import { fetchAuthSession } from "aws-amplify/auth";

const axios = axiosLib.create({
  baseURL: process.env.NEXT_PUBLIC_ADDONS_ENDPOINT,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Authorization:
      "eyJraWQiOiJyb3BMbEh4U0RLRENocjJzU0ZOZ2FOZ1JzNUg4M0g1a0xrSThNQ2Nya1hVPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI1NDA4ZTQ2OC00MDQxLTcwYzItMDVjNC00YzY4YjU1ZWZjODUiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfR1duMndROEtLIiwiY29nbml0bzp1c2VybmFtZSI6IjU0MDhlNDY4LTQwNDEtNzBjMi0wNWM0LTRjNjhiNTVlZmM4NSIsIm9yaWdpbl9qdGkiOiIwNzAzODg3NS1iNjBmLTQ3YWMtOGNiZC05YTNjNzNkZThlZjIiLCJhdWQiOiI2OGoxOXNxYWNjbGs4czdnbnEwaXMzN2VibyIsImV2ZW50X2lkIjoiYmFkNmY1NmQtOWM4Yy00MTA2LWI2ZmEtYWQ3OWQyNjUwMmI5IiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MjgzODg1NzAsImN1c3RvbTp1c2VySW5mbyI6IntcImJsZW5kaW5nXCI6e1widUlkXCI6XCI2NmU5MWMwNGNlN2YxMDcyZTk4ODRjOGNcIixcInJsXCI6XCJPV05FUlwiLFwiZE5cIjpcIldhaGlkXCIsXCJ0SWRcIjpcIjY2ZTkxYzA0Y2U3ZjEwNzJlOTg4NGM4OVwifX0iLCJleHAiOjE3Mjg1NjU2MTgsImlhdCI6MTcyODQ3OTIxOCwianRpIjoiYWY3NTNhNzAtNmRkZS00NTE3LTkyYWQtNjZjN2ZmYmRiN2U5IiwiZW1haWwiOiJ3YWhpZGhhdXFlZUBnbWFpbC5jb20ifQ.mZuiWmb0jYtpesQV_1uy4mrJ61k6hU-uQXFOzH4UHY0FKN0b4_d5VJspognKPEDdn_fbfpUv7GHCsCvy60cLFob2Sp_O4IzcdXfLW5fqJRzTkPqeyQWdHtN82WRc_8HMSiwo62eL2wxAgii7mPzipb3iv5iph93_UUh7fx1DNSUSzPK-ecetfBpI_PTpQJBJaDwIJdnSUPiR-yueOGUiW2I4Vu7lZ_efJ-CLjrknwDm5C4fWgmbjqqtgHNOBUxhfBMI7T3bwHyl12X3S7AgmZ3GPTtvfy_A1g1OgH2DtcxezZcbg47eIR-Qm9DJGRiTgSeCRvlGLRa1jGIMuV8ioEA",
    Tenant: "blending",
    "X-Service-Access-Token":
      "ya29.a0AcM612zUJRwhnRrQUniSzC2DhtvNFgFPpWdBg1M0chnAB-7dxIosIPtOTre-EasUb4nIv1rkcloKrKbM6jr1obzfCc4P5W63owk2okc4009FYfL_wemKK4zkNWHOmNnngWbl7fo_jI7jfhwrRixbL3e3RQRF21cNwFS3FX04aCgYKAQESARMSFQHGX2Mis1sZJ9-gMyNkjx__nKTvnw0175",
  },
});

axiosLib.interceptors.request.use(
  async (config) => {
    const cookie = Cookie.getJSON();
    console.log(cookie);
    // const session = await fetchAuthSession();
    // if (session) {
    // }
    const token =
      "eyJraWQiOiJyb3BMbEh4U0RLRENocjJzU0ZOZ2FOZ1JzNUg4M0g1a0xrSThNQ2Nya1hVPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI1NDA4ZTQ2OC00MDQxLTcwYzItMDVjNC00YzY4YjU1ZWZjODUiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfR1duMndROEtLIiwiY29nbml0bzp1c2VybmFtZSI6IjU0MDhlNDY4LTQwNDEtNzBjMi0wNWM0LTRjNjhiNTVlZmM4NSIsIm9yaWdpbl9qdGkiOiIwNzAzODg3NS1iNjBmLTQ3YWMtOGNiZC05YTNjNzNkZThlZjIiLCJhdWQiOiI2OGoxOXNxYWNjbGs4czdnbnEwaXMzN2VibyIsImV2ZW50X2lkIjoiYmFkNmY1NmQtOWM4Yy00MTA2LWI2ZmEtYWQ3OWQyNjUwMmI5IiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MjgzODg1NzAsImN1c3RvbTp1c2VySW5mbyI6IntcImJsZW5kaW5nXCI6e1widUlkXCI6XCI2NmU5MWMwNGNlN2YxMDcyZTk4ODRjOGNcIixcInJsXCI6XCJPV05FUlwiLFwiZE5cIjpcIldhaGlkXCIsXCJ0SWRcIjpcIjY2ZTkxYzA0Y2U3ZjEwNzJlOTg4NGM4OVwifX0iLCJleHAiOjE3Mjg0NzQ5NjgsImlhdCI6MTcyODM4ODU3MCwianRpIjoiYjdjYmY3NmItMjg1Ni00ZDhkLThlMjUtODM1YzEyY2Q3NDkyIiwiZW1haWwiOiJ3YWhpZGhhdXFlZUBnbWFpbC5jb20ifQ.Hnd39UwH-XvcdJgEygV8cUAKj_dcbXH3gMy0TcALGAeqAS_milFbRNyMyPwzd_Z0kmNDVYAakdgbvV0pdzWNXF_9War9fy8faZyfH-AnV_jE_-giSPstxuN-dF5S6c4P0DM33tWxBojaIFqbnW_pSdFgoCBDnd_EK--6Tb_g8RrYl7jki-9ltRLVHyRVsMYIAheFcLt2pMlzlcxUW0fSHF9Y46zjOI5XClK6hgGJfrcPFYTeI6YZTa6pSWExDr5a4mmb7ZbRgQf-vXGZIC-XF8iUZwOjDQp38S1E4mTOuIIA1Qma_5iKp3YEfripM8oJ3k9NgyWOLAShLaI5G5W4Gg";
    console.log(token);
    config.headers["Authorization"] = `${token}`;

    return config;
  },
  (error) => Promise.reject(error),
);

axiosLib.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized, redirecting...");
    }
    return Promise.reject(error);
  },
);

export default axios;
