import axios from 'axios';

export const getItems = async () => {
    const response = await axios.get('http:/localhost:3600/dispositivos');

    const data = await response.data
    return data
}