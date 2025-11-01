
import React, { useState } from 'react';
import HomeIcon from '@mui/icons-material/Home';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import CompanyPage from './CompanyPage';

const Company = () => {
  const [filters, setFilters] = useState({
    name: '',
    location: '',
    industry: '',
  });

  const onHandleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSearch = () => {
    console.log('Searching with filters:', filters);
  };

  return (
    <div className="d-flex flex-column">
      <div className="mx-4 mt-2 d-flex justify-content-between mb-3 border-bottom">
        <div className="d-flex">
          <HomeIcon style={{ fontSize: '30px', margin: '10px' }} />
          <h1 className="fs-6 mt-3">Company Directory</h1>
        </div>

        <div className="d-flex w-75 justify-content-end align-items-center">
   
          <TextField
            size="small"
            className="w-50 mx-2"
            placeholder="Search companies..."
            name="name"
            value={filters.name}
            onChange={onHandleChange}
          />

       
          <select
            className="form-select form-select-sm w-25 mx-2"
            name="location"
            value={filters.location}
            onChange={onHandleChange}
          >
            <option value="">All Locations</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
          </select>

        
          <select
            className="form-select form-select-sm w-25 mx-2"
            name="industry"
            value={filters.industry}
            onChange={onHandleChange}
          >
            <option value="">All Industries</option>
            <option value="Information Technology">Tech</option>
            <option value="Finance">Finance</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Marketing">Marketing</option>
            <option value="E-commerce">E-commerce</option>
          </select>

          <button className="border-0 bg-white mx-2" onClick={handleSearch}>
            <SearchIcon />
          </button>
        </div>
      </div>

      <CompanyPage filters={filters} />
    </div>
  );
};

export default Company;
