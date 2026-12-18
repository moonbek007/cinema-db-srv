import { Router } from "express";

import { calculateLCM } from "../controllers/lcm.controller.js";

import { MoviesEndpoints } from "../constants/constants.js";

const lcmRouter = Router();

lcmRouter.get(MoviesEndpoints.BASE, calculateLCM);

export default lcmRouter;
