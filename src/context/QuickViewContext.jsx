import { createContext, useContext, useState } from "react";

const QuickViewContext = createContext(null);

export function QuickViewProvider({ children }) {
  const [product, setProduct] = useState(null);
  return (
    <QuickViewContext.Provider
      value={{
        product,
        openQuickView: (p) => setProduct(p),
        closeQuickView: () => setProduct(null),
      }}
    >
      {children}
    </QuickViewContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useQuickView = () => useContext(QuickViewContext);
