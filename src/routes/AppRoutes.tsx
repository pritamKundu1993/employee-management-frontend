// routes/AppRoutes.tsx
import { Routes, Route } from 'react-router-dom';
import { EmployeeList, AddEmployee, EditEmployee } from '../pages';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<EmployeeList />} />
            <Route path="/add" element={<AddEmployee />} />
            <Route path="/edit/:id" element={<EditEmployee />} />
        </Routes>
    );
}
