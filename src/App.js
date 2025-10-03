import { Routes, Route } from 'react-router-dom';
import UsersPage from './pages/UserPage.js';
import UserDetails from './pages/UserDetails.js';
import AddUserPage from './pages/AddUserPage.js';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/add-user" element={<AddUserPage />} />
        </Routes>
    );
}
