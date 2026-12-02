import { useEffect } from "react";
import { useSelector, useStore } from "react-redux";
import axios from "axios";
import { BASE_URL } from "./constants";

export default function useAccountData(path, receiveData, hasData = false) {
  const userId = useSelector((state) => state.user?._id);
  const store = useStore();

  useEffect(() => {
    if (!userId || hasData) return;

    const controller = new AbortController();
    axios.get(BASE_URL + path, { withCredentials: true, signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted && store.getState().user?._id === userId) {
          store.dispatch(receiveData(data.data));
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.error(error);
      });

    return () => controller.abort();
  }, [userId, hasData, path, receiveData, store]);
}
