export default function ping(fs, args = []) {
  if (args.length === 0) {
    return ["Usage: ping <hostname or IP address>"];
  }

  const host = args[0];

  return {
    type: "ping",

    host,

    ip: "192.168.1.1",

    replies: [
      { time: "2ms", ttl: 128 },
      { time: "1ms", ttl: 128 },
      { time: "3ms", ttl: 128 },
      { time: "2ms", ttl: 128 },
    ],
  };
}
