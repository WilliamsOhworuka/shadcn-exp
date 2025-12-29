import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./page/home";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-6 bg-[#FAFAFA] min-h-screen">
        <Home />
      </div>
    </QueryClientProvider>
  );
}

export default App;
