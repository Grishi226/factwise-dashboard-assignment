import React, { useState, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function App() {
  const gridRef = useRef();

  const [rowData] = useState([
    { name: 'Rohit', age: 24, city: 'Mumbai', role: 'UI Designer' },
    { name: 'Aman', age: 26, city: 'Pune', role: 'Backend Dev' },
    { name: 'Neha', age: 23, city: 'Jaipur', role: 'Tester' },
    { name: 'Simran', age: 28, city: 'Delhi', role: 'HR' },
    { name: 'Kunal', age: 30, city: 'Chennai', role: 'Manager' },
    { name: 'Priya', age: 25, city: 'Bangalore', role: 'Frontend Dev' },
    { name: 'Rahul', age: 27, city: 'Hyderabad', role: 'DevOps' },
    { name: 'Anjali', age: 22, city: 'Kolkata', role: 'QA Engineer' },
    { name: 'Vikram', age: 29, city: 'Ahmedabad', role: 'Project Lead' },
    { name: 'Sonal', age: 24, city: 'Surat', role: 'UI Designer' },
    { name: 'Deepak', age: 31, city: 'Lucknow', role: 'Backend Dev' },
    { name: 'Meena', age: 26, city: 'Kanpur', role: 'Tester' },
    { name: 'Ramesh', age: 33, city: 'Patna', role: 'Manager' },
    { name: 'Sneha', age: 28, city: 'Bhopal', role: 'Frontend Dev' },
    { name: 'Arjun', age: 27, city: 'Indore', role: 'DevOps' },
    { name: 'Tanya', age: 23, city: 'Nagpur', role: 'QA Engineer' },
    { name: 'Karan', age: 29, city: 'Vadodara', role: 'Project Lead' },
    { name: 'Pooja', age: 25, city: 'Coimbatore', role: 'UI Designer' },
    { name: 'Mohit', age: 32, city: 'Madurai', role: 'Backend Dev' },
    { name: 'Ritika', age: 24, city: 'Visakhapatnam', role: 'Tester' },
  ]);

  const [columnDefs] = useState([
    { headerName: 'Name', field: 'name', sortable: true, filter: true },
    {
      headerName: 'Age',
      field: 'age',
      sortable: true,
      filter: 'agNumberColumnFilter',
    },
    { headerName: 'City', field: 'city', filter: true },
    { headerName: 'Role', field: 'role', filter: true },
  ]);

  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(5);

  // Export CSV
  const exportCSV = () => {
    gridRef.current.api.exportDataAsCsv();
  };

  return (
    <div
      style={{
        width: '95%',
        margin: '20px auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h2
        style={{
          textAlign: 'center',
          marginBottom: '25px',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontSize: '28px',
          fontWeight: '700',
          color: '#1976d2', // Blue color to match AG Grid box
          textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
          letterSpacing: '1px',
        }}
      >
        AG Grid Dashboard
      </h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '12px',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '10px 15px',
            width: '250px',
            borderRadius: '25px',
            border: '1px solid #ccc',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            outline: 'none',
            fontSize: '14px',
            transition: 'all 0.3s ease',
          }}
          onFocus={(e) =>
            (e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.25)')
          }
          onBlur={(e) =>
            (e.target.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)')
          }
        />

        <div>
          <label style={{ marginRight: '8px' }}>Rows per page:</label>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={{ padding: '6px', borderRadius: '4px' }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
          </select>
        </div>

        <button
          onClick={exportCSV}
          style={{
            padding: '8px 12px',
            backgroundColor: '#1976d2',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Export CSV
        </button>
      </div>
      <div
        className="ag-theme-alpine"
        style={{
          height: 500,
          width: '100%',
          backgroundColor: '#1976d2', // Blue background
          padding: '10px', // Inner padding
          borderRadius: '8px', // Rounded corners
          boxShadow: '0px 4px 12px rgba(0,0,0,0.2)',
        }}
      >
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          quickFilterText={search}
          pagination={true}
          paginationPageSize={pageSize}
          rowSelection="multiple"
          animateRows={true}
          defaultColDef={{ sortable: true, filter: true, resizable: true }}
        />
      </div>
    </div>
  );
}