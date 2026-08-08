"use client";
import React, { useEffect, useState } from "react";
import { Video, Users, Loader, Globe, ShuffleIcon } from "lucide-react";
import { io } from "socket.io-client";
import { AnimatePresence, motion } from "motion/react";
import VideoRoom from "./VideoRoom";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL!, {
  transports: ["websocket"],
});

export default function Hero() {
  const [status, setStatus] = useState("loading");
  const [roomId, setRoomId] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => setStatus("idle"), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const startChat = () => {
    socket.emit("start");
    setStatus("waiting");
  };
  useEffect(() => {
    socket.on("matched", ({ roomId }) => {
      // console.log(roomId);
      setRoomId(roomId);
      setStatus("chatting");
    });
    socket.on("partner_left", () => {
      window.location.reload();
    });
    socket.on("waiting", () => {
      setStatus("waiting");
    });
    return () => {
      socket.off();
    };
  }, []);
  function handleNext() {
    socket.emit("next");
    window.location.reload();
  }

  return (
    <section className="py-24 px-6 sm:px-12 lg:px-24">
      <AnimatePresence mode="wait">
        {status === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="rounded-full border border-violet-400/30 border-t-violet-400 p-4 animate-spin">
                <Loader className="h-8 w-8 text-violet-400" />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">
                  Preparing your space...
                </p>
                <p className="text-sm text-zinc-400">
                  Just a moment while we get everything ready.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {status === "idle" && (
          <motion.div
            key="hero"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            exit={{ y: 40, opacity: 0 }}
            className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2"
          >
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <h1 className="text-4xl font-extrabold leading-tight lg:text-4xl xl:text-5xl">
                Meeto - effortless video calling for teams and friends
              </h1>
              <p className="mt-6 max-w-xl text-lg text-zinc-300">
                High-quality video, instant rooms, and minimal setup. Start a
                call in seconds and invite anyone with a link — no downloads
                required.
              </p>

              <button
                onClick={startChat}
                className="mt-4 inline-flex items-center gap-3 rounded-md bg-violet-600 px-5 py-3 text-white shadow-lg transition hover:scale-105 hover:cursor-pointer hover:bg-violet-500 active:scale-95"
              >
                <Video className="h-5 w-5" />
                Start a room
              </button>

              <div className="mt-10 flex items-center gap-6 text-sm text-zinc-400">
                <div className="inline-flex items-center gap-3">
                  <Users className="h-5 w-5 text-violet-400" />
                  <span>Trusted by remote-first teams</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-4/3 w-full overflow-hidden rounded-2xl border border-white/5 bg-linear-to-br from-violet-800/40 via-indigo-800/30 to-black shadow-2xl">
                <div className="flex flex-col gap-4 p-6">
                  <div className="w-40 rounded-lg bg-linear-to-r from-violet-600 to-pink-500 p-2 text-xs font-medium">
                    Live room • 3 participants
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <div className="rounded-md bg-zinc-900/60" />
                    <div className="rounded-md bg-zinc-900/60" />
                    <div className="col-span-2 h-36 rounded-md bg-zinc-900/60" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {status === "waiting" && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[50vh] items-center justify-center"
          >
            <div className="flex flex-col items-center gap-3">
              <Loader className="h-10 w-10 animate-spin text-violet-400" />
              <motion.p
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, ease: "linear", duration: 1.1 }}
                className="text-sm text-zinc-400"
              >
                Connecting your room...
              </motion.p>
            </div>
          </motion.div>
        )}
        {status === "chatting" && roomId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-50 flex flex-col bg-black"
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 bg-black/60 backdrop-blur border-b border-white/10">
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <Globe size={16} />
                Meeto|Connected
              </div>
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-400 text-white "
              >
                <ShuffleIcon size={16} /> Next
              </motion.button>
            </div>
            <div className="flex-1 min-h-0 w-full">
              <VideoRoom roomId={roomId} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
