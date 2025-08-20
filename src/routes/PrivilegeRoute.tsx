// // src/routes/PrivilegeRoute.tsx
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const PrivilegeRoute = ({
//   children,
//   requiredPrivileges = [],
//   requiredRoles = [],
//   requireAll = false,
//   fallback = <Navigate to="/" replace />,
//   checkMode = 'both'
// }) => {
//   const { loading, user, hasPrivilege, hasAnyPrivilege, hasAllPrivileges, hasRole } = useAuth();

//   if (loading) return <div>Loading...</div>;
//   if (!user) return <Navigate to="/signin" replace />;

//   // Determine access based on checkMode
//   let hasAccess = false;

//   switch (checkMode) {
//     case 'privilege':
//       hasAccess = requiredPrivileges.length === 0 || 
//         (requireAll 
//           ? hasAllPrivileges(requiredPrivileges)
//           : hasAnyPrivilege(requiredPrivileges));
//       break;
    
//     case 'role':
//       hasAccess = requiredRoles.length === 0 || 
//         (requireAll
//           ? requiredRoles.every(role => hasRole(role))
//           : requiredRoles.some(role => hasRole(role)));
//       break;
    
//     case 'both':
//     default:
//       const hasPrivilegeAccess = requiredPrivileges.length === 0 || 
//         (requireAll 
//           ? hasAllPrivileges(requiredPrivileges)
//           : hasAnyPrivilege(requiredPrivileges));
      
//       const hasRoleAccess = requiredRoles.length === 0 || 
//         (requireAll
//           ? requiredRoles.every(role => hasRole(role))
//           : requiredRoles.some(role => hasRole(role)));
      
//       hasAccess = hasPrivilegeAccess && hasRoleAccess;
//       break;
//   }

//   return hasAccess ? <>{children}</> : <>{fallback}</>;
// };

// export default PrivilegeRoute;
