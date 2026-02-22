import axios from "axios"

const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1',
    timeout: 10000,
});

const requestPromise = (type, url, data, json = true) => {
    if (!['get', 'put', 'post', 'delete', 'patch'].includes(type)) {
        throw new Error("Invalid Http verb for " + url);
    }
    return new Promise((resolve, reject) => {
        const token = localStorage.getItem('token');
        const headers = {
            'Accept': 'application/json',
        }
        if (json) {
            headers['Content-Type'] = 'application/json';
        }
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const config = {
            method: type,
            url,
            headers,
        }
        if (type === 'get') {
            config['params'] = data
        } else {
            config['data'] = data;
        }

        instance(config)
            .then(function (response) {
                resolve(response.data)
            })
            .catch(error => {
                console.log("main error: ", error)
                reject(error.response ? error.response.data : error)
            });
    });
}

export const getRequest = (url, data = {}, json = true) => {
    return requestPromise('get', url, data, json);
}
export const postRequest = (url, data, json = true) => {
    return requestPromise('post', url, data, json);
}
export const putRequest = (url, data = {}, json = true) => {
    return requestPromise('put', url, data, json);
}
export const deleteRequest = (url, data = {}, json = true) => {
    return requestPromise('delete', url, data, json);
}
export const patchRequest = (url, data, json = true) => {
    return requestPromise('patch', url, data, json);
}