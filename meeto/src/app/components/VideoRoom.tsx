import React, { useEffect, useRef } from "react";

const VideoRoom = ({ roomId }: { roomId: string }) => {
  const zpRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let isActive = true;

    const start = async () => {
      const container = containerRef.current;

      if (!container) {
        return;
      }

      const { ZegoUIKitPrebuilt } =
        await import("@zegocloud/zego-uikit-prebuilt");
      if (!isActive) {
        return;
      }

      const userId = crypto.randomUUID();
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        Number(process.env.NEXT_PUBLIC_ZEGO_APP_ID),
        process.env.NEXT_PUBLIC_SERVER_SECRET!,
        roomId,
        userId,
        "stranger",
      );
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zpRef.current = zp;
      zpRef.current.joinRoom({
        container,
        scenario: {
          mode: ZegoUIKitPrebuilt.VideoConference,
        },
        showPreJoinView: false,
        showTextChat: true,
        maxUsers: 2,
      });
    };
    start();
    return () => {
      isActive = false;
      if (zpRef.current) {
        try {
          zpRef.current.leaveRoom();
          zpRef.current.destroy();
        } catch (error) {
          zpRef.current = null;
        }
      }
    };
  }, [roomId]);
  return <div ref={containerRef} className="h-full w-full" />;
};

export default VideoRoom;
