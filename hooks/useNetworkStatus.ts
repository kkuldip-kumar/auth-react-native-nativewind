// hooks/useNetworkStatus.ts
import NetInfo, { NetInfoState } from "@react-native-community/netinfo";
import { useEffect, useRef, useState } from "react";
import { queryClient } from "../lib/query/queryClient";

export function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const wasOffline = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      const connected = state.isConnected ?? false;
      setIsConnected(connected);

      if (!connected) {
        wasOffline.current = true;
        setShowBanner(true);
      } else if (wasOffline.current) {
        // Just came back online → refetch stale queries
        queryClient.invalidateQueries();
        wasOffline.current = false;
        // Show "back online" banner briefly
        setShowBanner(true);
        setTimeout(() => setShowBanner(false), 3000);
      }
    });

    return () => unsubscribe();
  }, []);

  const dismissBanner = () => setShowBanner(false);

  return { isConnected, showBanner, dismissBanner };
}