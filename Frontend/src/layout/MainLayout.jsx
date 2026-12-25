import { Outlet } from 'react-router';


function MainLayout() {
  return (
    <div>
      <div>
        Navber
      </div>
         
         <Outlet></Outlet>

      <div>
        Footer
      </div>
    </div>
  );
}

export default MainLayout;