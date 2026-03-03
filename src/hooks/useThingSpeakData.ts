// src/hooks/useThingSpeakData.ts
import { useEffect, useState, useRef } from "react";

type ThingSpeakFeed = {
  created_at: string;
  entry_id: number;
  field1?: string;
  field2?: string;
  field3?: string;
};

export default function useThingSpeakData(channelId: string | number, readApiKey?: string | null) {
  const [data, setData] = useState<{ feeds?: ThingSpeakFeed[]; channel?: any } | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!channelId) return;

    const fetchLatest = async () => {
      try {
        const url = `https://api.thingspeak.com/channels/${channelId}/feeds.json?results=1${
          readApiKey ? `&api_key=${readApiKey}` : ""
        }`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setData(json);
        setError(null);
      } catch (err: any) {
        setError(err);
      }
    };

    fetchLatest();
    setIsLive(true);
    intervalRef.current = window.setInterval(fetchLatest, 15000);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      setIsLive(false);
    };
  }, [channelId, readApiKey]);

  return { data, isLive, error };
}