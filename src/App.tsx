import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./page/home";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-6">
        <Home />
      </div>
    </QueryClientProvider>
  );
}

export default App;
