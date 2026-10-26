import Navbar from "./Navbar";

const Page = ({ children, onLogOut }) => {
  return (
    <div>
      <Navbar onLogout={onLogOut} />
      <main className="pt-8 max-w-300 px-4 mx-auto">{children}</main>
    </div>
  );
};
export default Page;
