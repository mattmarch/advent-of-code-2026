export const today = () => {
  const now = new Date();
  return Number(process.argv[2] ?? now.getDate());
};
