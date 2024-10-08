import axiosLib from "axios";
import Cookies from "js-cookie";

const axios = axiosLib.create({
  baseURL: process.env.NEXT_PUBLIC_ADDONS_ENDPOINT,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosLib.interceptors.request.use(
  (config) => {
    // Add token dynamically if available (for example)
    const token =
      "eyJraWQiOiJyb3BMbEh4U0RLRENocjJzU0ZOZ2FOZ1JzNUg4M0g1a0xrSThNQ2Nya1hVPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI1NDA4ZTQ2OC00MDQxLTcwYzItMDVjNC00YzY4YjU1ZWZjODUiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfR1duMndROEtLIiwiY29nbml0bzp1c2VybmFtZSI6IjU0MDhlNDY4LTQwNDEtNzBjMi0wNWM0LTRjNjhiNTVlZmM4NSIsIm9yaWdpbl9qdGkiOiIxNmRjOWQ0NS01ZTU5LTQ0YzMtOTM0ZS1iODc5N2RlNDUxYTIiLCJhdWQiOiI2OGoxOXNxYWNjbGs4czdnbnEwaXMzN2VibyIsImV2ZW50X2lkIjoiZDk4ZmRlZWMtZGYxMC00ZmMyLWI0YTAtMTJiNGNlYWRjODBhIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MjgzMDE5NjIsImN1c3RvbTp1c2VySW5mbyI6IntcImJsZW5kaW5nXCI6e1widUlkXCI6XCI2NmU5MWMwNGNlN2YxMDcyZTk4ODRjOGNcIixcInJsXCI6XCJPV05FUlwiLFwiZE5cIjpcIldhaGlkXCIsXCJ0SWRcIjpcIjY2ZTkxYzA0Y2U3ZjEwNzJlOTg4NGM4OVwifX0iLCJleHAiOjE3MjgzODgzNjEsImlhdCI6MTcyODMwMTk2MiwianRpIjoiNGQyZjc3ZTYtZjkyMS00NTcwLThjZmEtNTFlNTg1ZTBiYTE1IiwiZW1haWwiOiJ3YWhpZGhhdXFlZUBnbWFpbC5jb20ifQ.Bh0cWSUxWaehCcbEUNOgt4F9gz50rl6sMDoVmLL2o52TdJfhzxLViUcF_PV4WiawUcMWcgXme2xh8hDrjo5GnkngSmzlDOAG-M8T26S9YEKzhWmT68wYTuSFuF9gQtM6mNSDKh3qOuoH-GsZ5limAGh-3jes1dik4sHR7cLCqNLUYKFLT1NKG7OPwj9hh_F7mglg_zbPcaXTeb7fEPFQlc0dWEdUx0J_wLcZRIFtGdKpYBD3bO80iIr2u4GskjmesvbuRtZvV4cWQA7xV4uFofUGGIJR5QpsKThA9LS2NxQ4G5KUxMSat0S4r0mfztITzCRVDbQlifSUBfkoOYPqMQ";
    if (token) {
      config.headers["Authorization"] = `${token}`;
    }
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
