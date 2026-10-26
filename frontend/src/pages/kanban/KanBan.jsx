import { useEffect, useState } from "react";
import Page from "./components/Page";
import AuthScreen from "./components/AuthScreen";
import { api, clearToken, getToken } from "./api";
import BoardsView from "./components/BoardsView";
import BoardView from "./components/BoardView";
import Loading from "./components/Loading";

const KanBan = () => {
  const [checking, setChecking] = useState(() => Boolean(getToken()));
  const [user, setUser] = useState(null);
  const [boardId, setBoardId] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  useEffect(() => {
    if (!getToken()) return;
    api
      .me()
      .then(setUser)
      .catch(() => {
        clearToken();
        setUser(null);
      })
      .finally(() => setChecking(false));
  }, []);
  const handleLogout = () => {
    clearToken();
    setUser(null);
    setBoardId(null);
    setAuthMode("login");
  };
  if (checking)
    return (
      <Page>
        <Loading />
      </Page>
    );
  if (!user)
    return (
      <AuthScreen
        key={authMode}
        mode={authMode}
        onSwitch={setAuthMode}
        onAuthenticated={setUser}
      />
    );
  return (
    <Page onLogOut={handleLogout}>
      {boardId === null ? (
        <BoardsView onOpenBoard={setBoardId} />
      ) : (
        <BoardView
          boardId={boardId}
          onBack={() => setBoardId(null)}
        />
      )}
    </Page>
  );
};
export default KanBan;
