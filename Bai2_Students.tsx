import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

interface Student {
  id: string;
  name: string;
  class: string;
  averageScore: number;
}

const Bai2_Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    axios.get('https://vn.rtienThanhPho?format=json')
      .then(res => setStudents(res.data))
      .catch(err => console.error('Lỗi khi fetch sinh viên:', err));
  }, []);

  const sortedStudents = [...students].sort((a, b) =>
    sortAsc ? a.averageScore - b.averageScore : b.averageScore - a.averageScore
  );

  return (
    <div style={{ padding: '20px' }}>
      <h2>📚 Bài 2: Danh sách sinh viên</h2>
      <button onClick={() => setSortAsc(!sortAsc)}>
        Sắp xếp theo điểm trung bình {sortAsc ? '↑' : '↓'}
      </button>
      <table border={1} cellPadding={8} style={{ marginTop: '10px' }}>
        <thead>
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Lớp</th>
            <th>Điểm TB</th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.class}</td>
              <td>{student.averageScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Bai2_Students;
