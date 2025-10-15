import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

interface Flight {
  name: string;
  date_utc: string;
  success: boolean | null;
}

const Bai3_News: React.FC = () => {
  const [flights, setFlights] = useState<Flight[]>([]);

  useEffect(() => {
    axios.get('https://api.spacexdata.com/v4/launches?limit=10')
      .then(res => setFlights(res.data))
      .catch(err => console.error('Lỗi khi fetch chuyến bay:', err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>🚀 Bài 3: Danh sách chuyến bay</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Tên chuyến bay</th>
            <th>Ngày bay</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((flight, index) => (
            <tr key={index}>
              <td>{flight.name}</td>
              <td>{new Date(flight.date_utc).toLocaleDateString()}</td>
              <td>
                {flight.success === null
                  ? 'Chưa rõ'
                  : flight.success
                  ? 'Thành công'
                  : 'Thất bại'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Bai3_News;
