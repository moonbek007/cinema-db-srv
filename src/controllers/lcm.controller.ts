import { type Request, type Response } from "express";

export const calculateLCM = async (
  req: Request<{}, unknown, unknown, { x: string; y: string }>,
  res: Response,
) => {
  try {
    const { x, y } = req.query;
    const lcm = lcmBig(BigInt(x), BigInt(y));
    return res.status(200).send(lcm.toString());
  } catch (error) {
    return res
      .status(500)
      .json({ error: "No 'x' or 'y' query param provided." });
  }
};

function gcdBig(a: bigint, b: bigint) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcmBig(a: bigint, b: bigint) {
  a = BigInt(a);
  b = BigInt(b);

  if (a === 0n || b === 0n) return 0n;

  return (a / gcdBig(a, b)) * b;
}
