import axios from "axios";

//create Axios Instance 

const axiosInstance = axios.create({
    baseURL : 'http://localhost:3000/api/user',
    withCredentials : true
});


axiosInstance.interceptors.request.use( request => {
    const token = sessionStorage.getItem("accesstoken");
    if(token){
        request.headers.Authorization = `Bearer ${token}`
    }
    return request
}, error => {
    return Promise.reject(error)
});

axiosInstance.interceptors.response.use( response => {
    return response
}, async error => {
    if(error.response  && error.response.status === 401){
        try{
            const response = await axiosInstance.post('/refresh' , {} , {
                withCredentials : true
            });
            const newaccesstoken = response.data.token ; 
            sessionStorage.setItem('accesstoken', newaccesstoken);
            error.config.headers.authorization = `Bearer ${newaccesstoken}`;
            return axiosInstance(error.config);
        }catch(err){
            console.log(err.message)
            sessionStorage.removeItem("accesstoken");
            window.location.href = '/signin'
        }
    }
    return Promise.reject(error)
});

export default axiosInstance;