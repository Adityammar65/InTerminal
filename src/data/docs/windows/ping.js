export default {
  name: "ping",
  description: "Sends ICMP packets to test network connectivity.",
  syntax: "ping [hostname] [options]",
  examples: ["ping google.com", "ping 127.0.0.1 -n 4"],
};
