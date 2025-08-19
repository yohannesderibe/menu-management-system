// import React, { lazy, Suspense, useState } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Sidebar from '../components/bars/Sidebar';
// import TopBar from '../components/bars/TopBar';
// import ProtectedRoute from './ProtectedRoute';
// // Lazy-loaded Auth Pages
// const SignIn = lazy(() => import('../pages/auth/SignIn'));
// const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
// const Otp = lazy(() => import('../pages/auth/OTPForm'));
// const ChangePassword = lazy(() => import('../pages/auth/ChangePassword'));

// // Lazy-loaded Admin Pages
// const AdminDash = lazy(() => import('../pages/admin/Dashboard'));
// const MerchantSideBar = lazy(() => import('../pages/admin/merchant/merchantTable'));
// const BusinessDetails = lazy(() => import('../pages/admin/merchant/BusinessDetails'));
// const AddressAndContact = lazy(() => import('../pages/admin/merchant/AddressAndContact'));
// // const Categories = lazy(() => import('../pages/admin/merchant/Catagory'));
// // const MenuManager = lazy(() => import('../pages/admin/merchant/MenuManager'));
// // const QrCode = lazy(() => import('../pages/admin/merchant/QRCodes'));

// // Lazy-loaded Merchant Pages
// const MerchantDash = lazy(() => import('../pages/merchant/Merchant'));
// const MerchantQr = lazy(() => import('../pages/merchant/Merchant-qr'));
// const MerchantCategories = lazy(() => import('../pages/merchant/Merchant-catagory'));
// const MerchantMenu = lazy(() => import('../pages/merchant/Merchant-menu'));
// const MerchantTable = lazy(() => import('../pages/merchant/merchantTable'));

// const SpecifQR = lazy(() => import('../pages/merchant/specifiqr'));

// interface DashboardLayoutProps {
//   children: React.ReactNode;
//   role: 'admin' | 'merchant';
// }

// // ✅ DashboardLayout: Conditional Sidebar for Admins Only
// const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role }) => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="h-screen w-screen flex flex-col overflow-hidden">
//       <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)}
//       className={role ==='admin' ?'sm:ml-72':''}
//       />
//       <div className="flex flex-1 overflow-hidden">
//         {role === 'admin' && (
//           <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//         )}
//         <main
//           className={`flex-1 overflow-y-auto bg-gray-50 p-4 mt-16 ${
//             role === 'admin' ? 'lg:ml-72' : ''
//           }`}
//         >
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// };

// const AppRoutes: React.FC = () => {
//   const role = (localStorage.getItem('role') || 'merchant') as 'admin' | 'merchant';

//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <Routes>
//         {/* Public Auth Routes */}
//         <Route path="/" element={<SignIn />} />
//         <Route path="/signin" element={<SignIn />} />
//         <Route path="/login" element={<SignIn />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/otp" element={<Otp />} />
//         <Route path="/change-password" element={<ChangePassword />} />
//         <Route path="/merchant/:id/qr" element={<SpecifQR />} />


//         {/* Admin Routes */}
//         <Route
//           path="/admin-dash"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <AdminDash />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/admin-merchant"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <MerchantSideBar />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/business-details"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <BusinessDetails />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/address-and-contact"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <AddressAndContact />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         {/* <Route
//           path="/categories"
//           element={
//             <ProtectedRoute>            
//               <DashboardLayout role="admin">
//               <Categories />
//             </DashboardLayout>
//             </ProtectedRoute>

//           }
//         />
//         <Route
//           path="/menu-manager"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <MenuManager />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/qrcode"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="admin">
//               <QrCode />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         /> */}

//         {/* Merchant Routes */}
//         <Route
//           path="/merchant-dash"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="merchant">
//               <MerchantDash />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/merchant-qr"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="merchant">
//               <MerchantQr />
  
//             </DashboardLayout>
//   </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/merchant-categories"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="merchant">
//               <MerchantCategories />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/merchant-menu"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="merchant">
//               <MerchantMenu />
//             </DashboardLayout>
//             </ProtectedRoute>

//           }
//         />
//         <Route
//           path="/merchant-table"
//           element={
//             <ProtectedRoute>
//             <DashboardLayout role="merchant">
//               <MerchantTable />
//             </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />

//         {/* Fallback Route */}
//       </Routes>
//     </Suspense>
//   );
// };

// export default AppRoutes;
import React, { lazy, Suspense, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from '../components/bars/Sidebar';
import TopBar from '../components/bars/TopBar';
import ProtectedRoute from './ProtectedRoute';
import { MenuProvider } from '../context/public_menu/MenuContext';

// Type definitions for cleaner code
type Role = 'SuperAdmin' | 'merchant';
type LazyComponent = React.LazyExoticComponent<React.ComponentType<any>>;

// Lazy-loaded Auth Pages
const SignIn = lazy(() => import('../pages/auth/SignIn'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const Otp = lazy(() => import('../pages/auth/OTPForm'));
const ChangePassword = lazy(() => import('../pages/auth/ChangePassword'));
const SetPassword = lazy(()=>import ('../pages/auth/SetPassword'))

// Lazy-loaded Admin Pages
const AdminDash = lazy(() => import('../pages/admin/Dashboard'));
const MerchantSideBar = lazy(() => import('../pages/admin/merchant/merchantTable'));
const BusinessDetails = lazy(() => import('../pages/admin/merchant/BusinessDetails'));
const AddressAndContact = lazy(() => import('../pages/admin/merchant/AddressAndContact'));
 const QrCode = lazy(() => import('../pages/admin/merchant/QRCodes'));


// Lazy-loaded Merchant Pages
const MerchantDash = lazy(() => import('../pages/merchant/Merchant'));
const MerchantQr = lazy(() => import('../pages/merchant/Merchant-qr'));
const MerchantCategories = lazy(() => import('../pages/merchant/Merchant-catagory'));
const MerchantMenu = lazy(() => import('../pages/merchant/Merchant-menu'));
const MerchantTable = lazy(() => import('../pages/admin/merchant/merchantTable'));
const SpecifQR = lazy(() => import('../pages/merchant/specifiqr'));


// Lazy-loaded users pages 
const UserDash = lazy(() => import('../pages/admin/users/index'));

// Lazy-loaded Roles Pages
const RoleDash = lazy(()=> import('../pages/admin/roles/index'))




// lazy-loaded public menu page 
const LoadingScreen = lazy(() => import('../pages/public_menu/LoadingScreen'));
const Dashboard = lazy(() => import('../pages/public_menu/Home'));
const FoodDetailPage = lazy(() => import('../pages/public_menu/FoodDetailPage'));
const Categories = lazy(() => import('../pages/public_menu/Categories'));
const MainDishes = lazy(() => import('../pages/public_menu/MainDishes'));
const Specials = lazy(() => import('../pages/public_menu/Specials'));
const MenuLoader = lazy(() => import('../pages/public_menu/MenuLoader'));

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: Role;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <TopBar 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        style={role === 'SuperAdmin' ? { marginLeft: '18rem' } : undefined}
      />
      <div className="flex flex-1 overflow-hidden">
        {role === 'SuperAdmin' && (
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}
        <main
          className={`flex-1 overflow-y-auto bg-gray-50 p-4 mt-16 ${
            role === 'SuperAdmin' ? 'lg:ml-72' : ''
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

interface ProtectedRouteWrapperProps {
  role: Role;
  component: LazyComponent;
}

const ProtectedRouteWrapper: React.FC<ProtectedRouteWrapperProps> = ({ 
  role, 
  component: Component 
}) => (
  <ProtectedRoute>
    <DashboardLayout role={role}>
      <Component />
    </DashboardLayout>
  </ProtectedRoute>
);

const AppRoutes: React.FC = () => {

  return (
    <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/" element={<SignIn />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/merchant/:id/qr" element={<SpecifQR />} />
        <Route path="/SetPassword" element={<SetPassword />}  />
        {/* Admin Routes */}
        <Route 
          path="/admin-dash" 
          element={<ProtectedRouteWrapper role="SuperAdmin" component={AdminDash} />} 
        />
        <Route 
          path="/admin-merchant" 
          element={<ProtectedRouteWrapper role="SuperAdmin" component={MerchantSideBar} />} 
        />
        <Route 
          path="/business-details" 
          element={<ProtectedRouteWrapper role="SuperAdmin" component={BusinessDetails} />} 
        />
        <Route 
          path="/address-and-contact" 
          element={<ProtectedRouteWrapper role="SuperAdmin" component={AddressAndContact} />} 
        />

        {/* Merchant Routes */}
        <Route 
          path="/merchant-dash" 
          element={<ProtectedRouteWrapper role="merchant" component={MerchantDash} />} 
        />
        <Route 
          path="/merchant-qr" 
          element={<ProtectedRouteWrapper role="merchant" component={MerchantQr} />} 
        />
        <Route 
          path="/merchant-categories" 
          element={<ProtectedRouteWrapper role="merchant" component={MerchantCategories} />} 
        />
        <Route 
          path="/merchant-menu" 
          element={<ProtectedRouteWrapper role="merchant" component={MerchantMenu} />} 
        />
        <Route 
          path="/merchant-table" 
          element={<ProtectedRouteWrapper role="merchant" component={MerchantTable} />} 
        />
        <Route path='/admins-qr:id' 
        element ={<ProtectedRouteWrapper role="SuperAdmin" component={QrCode}/>} 
        />



 <Route path='/users' 
        element ={<ProtectedRouteWrapper role="SuperAdmin" component={UserDash}/>} 
        />



        
 <Route path='/roles' 
        element ={<ProtectedRouteWrapper role="SuperAdmin" component={RoleDash}/>} 
        />




        {/* Public Menu Routes */}
        <Route path="/loading" element={<LoadingScreen />} />
        <Route path="/menu_dashboard" element={
          <MenuProvider>
            <Dashboard />
          </MenuProvider>
        } />
        <Route path="/detail/:id" element={
          <MenuProvider>
            <FoodDetailPage />
          </MenuProvider>
        } />
        <Route path="/categories" element={
          <MenuProvider>
            <Categories />
          </MenuProvider>
        } />
        <Route path="/categories/:name" element={
          <MenuProvider>
            <MainDishes />
          </MenuProvider>
        } />
        <Route path="/specials" element={
          <MenuProvider>
            <Specials />
          </MenuProvider>
        } />
        <Route path="/menu/:slug" element={
          <MenuProvider>
            <MenuLoader />
          </MenuProvider>
        } />
    

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;