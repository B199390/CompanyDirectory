import React, { useEffect, useState } from 'react';
import { CompanyServices } from '../Services/CompanyServices';
import { Card, CardContent, Typography } from '@mui/material';
import { Box, CircularProgress } from '@mui/material';

const CompanyPage = ({ filters }) => {
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);


 
  useEffect(() => {
    CompanyServices.getAllCompanies().then((response) => {
      setRecords(response);
      setFilteredRecords(response);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = [...records];

    if (filters.name.trim() !== '') {
      result = result.filter((company) =>
        company.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    if (filters.location.trim() !== '') {
      result = result.filter(
        (company) =>
          company.location.toLowerCase() === filters.location.toLowerCase()
      );
    }

    if (filters.industry.trim() !== '') {
      result = result.filter(
        (company) =>
          company.industry.toLowerCase() === filters.industry.toLowerCase()
      );
    }

    setFilteredRecords(result);
  }, [filters, records]);

    if (loading) {
    return (
      <Box
        sx={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress size={60} thickness={4} color="primary" />
      </Box>
    );
  }



  return (
    <>
      {filteredRecords.length > 0 ? (
        <div className="d-flex flex-wrap justify-content-center">
          {filteredRecords.map((company) => (
            <Card key={company.id} style={{ width: '400px', margin: '10px' }}>
              <CardContent>
                <Typography variant="h6">{company.name}</Typography>
                <Typography color="text.secondary">
                  {company.industry}
                </Typography>
                <Typography variant="body2">
                  Location: {company.location}
                </Typography>
                <Typography variant="body2">
                  Employees: {company.employees}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-center mt-3">No records found</p>
      )}

   
    </>
  );
};

export default CompanyPage;
