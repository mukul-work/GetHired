import express from "express";
import {
  getPlacements,
  getStats,
  getYearlyChart,
  getBranchChart,
  getCompaniesChart,
  getPackageDist,
  getTopPerformers,
  getFilters,
} from "../controllers/placementController.js";

const router = express.Router();
//these routes will show the dummy data initially
//this is a safeguard against netwrok errors and server failures
router.get("/",                  getPlacements);
router.get("/stats",             getStats);
router.get("/chart/yearly",      getYearlyChart);
router.get("/chart/branch",      getBranchChart);
router.get("/chart/companies",   getCompaniesChart);
router.get("/chart/package-dist",getPackageDist);
router.get("/top-performers",    getTopPerformers);
router.get("/filters",           getFilters);

export default router;
