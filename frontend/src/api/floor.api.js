import api from './config';

export const getLayout = async () => {
    const response = await api.get('/floors/layout');
    return response.data;
};

export const addFloor = async (floorData) => {
    const response = await api.post('/floors/add-floor', floorData);
    return response.data;
};

export const addTable = async (tableData) => {
    const response = await api.post('/floors/add-table', tableData);
    return response.data;
};