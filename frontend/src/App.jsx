import { useState } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import ListingsPage from "./pages/ListingsPage";
import HomePage from './pages/HomePage';
import MyListingsPage from "./pages/MyListingsPage";
import CreateListingPage from "./pages/CreateListingPage";
import ListingDetailPage from './pages/ListingDetailPage';
import EditListingPage from "./pages/EditListingPage";
import MyPurchasesPage from "./pages/MyPurchases";
import AdminUsersPage from "./pages/AdminUsersPage";
import ProfilePage from "./pages/ProfilePage";
import EditProfilePage from "./pages/EditProfilePage";
import AdminListingsPage from "./pages/AdminListingsPage";
import AdminPanelHome from "./pages/AdminPanelHome";
const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        
        <Route index element={<HomePage />} />

        
        <Route path='/login' element={<LoginPage />} />
        <Route path='/signup' element={<SignUpPage />} />
        <Route path='/my-listings' element={<MyListingsPage />} />
        <Route path="/create-listing" element={<CreateListingPage />} />
        <Route path="/listing/:id" element={<ListingDetailPage />} />
        <Route path="/listings/:id/edit" element={<EditListingPage />} />
        <Route path="/purchases" element={<MyPurchasesPage />} />
        
        <Route path="browse" element={<ListingsPage />} />
        <Route path='/profile' element={<ProfilePage />} />
        <Route path="/profile/:id" element={<ProfilePage />} />
        <Route path='/profile/edit' element={<EditProfilePage />} />

        <Route path="/admin/home" element={<AdminPanelHome />} />
        <Route path='/admin/users' element={<AdminUsersPage />} />
        <Route path='/admin/listings' element={<AdminListingsPage />} />

      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
