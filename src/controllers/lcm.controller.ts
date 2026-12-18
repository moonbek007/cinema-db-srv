import { type Request, type Response } from "express";

const NATURAL_NUMBER_REGEX = /^[1-9]\d*$/;

export const calculateLCM = async (
  req: Request<{}, unknown, unknown, { x: string; y: string }>,
  res: Response,
) => {
  res.type("text/plain");
  const { x, y } = req.query;
  if (
    typeof x !== "string" ||
    typeof y !== "string" ||
    !NATURAL_NUMBER_REGEX.test(x) ||
    !NATURAL_NUMBER_REGEX.test(y)
  ) {
    return res.status(200).send("NaN");
  }
  try {
    const xBig = BigInt(x.trim());
    const yBig = BigInt(y.trim());
    const lcm = lcmBig(xBig, yBig);
    return res.status(200).send(lcm.toString());
  } catch (error) {
    return res.status(500).send("NaN");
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
