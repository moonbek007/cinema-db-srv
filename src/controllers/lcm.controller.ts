import { type Request, type Response } from "express";

export const calculateLCM = async (
  req: Request<{}, unknown, unknown, { x: string; y: string }>,
  res: Response,
) => {
  const { x, y } = req.query;
  if (
    typeof x !== "string" ||
    typeof y !== "string" ||
    !x.trim() ||
    !y.trim()
  ) {
    return res.status(200).send("NaN");
  }
  try {
    const xBig = BigInt(x.trim());
    const yBig = BigInt(y.trim());
    if (xBig < 0n || yBig < 0n) {
      return res.status(200).send("NaN");
    }
    const lcm = lcmBig(xBig, yBig);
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
