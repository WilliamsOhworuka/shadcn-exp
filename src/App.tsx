import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Auto } from "./page/auto";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-6 bg-[#FAFAFA] min-h-screen">
        <Auto />
      </div>
    </QueryClientProvider>
  );
}

export default App;
