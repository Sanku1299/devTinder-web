import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useSelector, useStore } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useEffect } from "react";

const Body = () => {
  const store = useStore();
  const navigate = useNavigate();
  const userId = useSelector((state) => state.user?._id);

  useEffect(() => {
    if (userId) return;

    const controller = new AbortController();
    axios.get(BASE_URL + "/profile/view", { withCredentials: true, signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted && !store.getState().user) {
          store.dispatch(addUser(data));
        }
      })
      .catch((error) => {
        if (controller.signal.aborted || store.getState().user) return;
        if (error.response?.status === 401) navigate("/login", { replace: true });
        else console.error(error);
      });

    return () => controller.abort();
  }, [userId, navigate, store]);

  return (
    <div className="flex min-h-dvh flex-col">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
export default Body;
