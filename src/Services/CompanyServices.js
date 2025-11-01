import axios from 'axios';
const API_URL = 'http://localhost:3000/companies';

export const CompanyServices={
    getAllCompanies: async()=>{
        const res=await axios.get(API_URL);
        return res.data;
    },
    addCompany:async(companyData)=>{
        const res=await axios.post(API_URL,companyData);
        return res.data;
    },
    getByCompanyId:async(companyId)=>{
        const res=await axios.get(`${API_URL}${companyId}`);
        return res.data;
    },
    updateCompany:async(companyId,companyData)=>{
        const res=await axios.put(`${API_URL}${companyId}`,companyData);
        return res.data;
    },
    deleteCompany:async(companyId)=>{
        const res=await axios.delete(`${API_URL}${companyId}`);
        return res.data;
    }


}