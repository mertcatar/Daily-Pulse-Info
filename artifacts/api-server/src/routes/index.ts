import { Router, type IRouter } from "express";
import healthRouter from "./health";
import weatherRouter from "./weather";
import currencyRouter from "./currency";
import newsRouter from "./news";
import trendsRouter from "./trends";
import youtubeRouter from "./youtube";
import historyRouter from "./history";
import dailyRouter from "./daily";
import eventsRouter from "./events";

const router: IRouter = Router();

router.use(healthRouter);
router.use(weatherRouter);
router.use(currencyRouter);
router.use(newsRouter);
router.use(trendsRouter);
router.use(youtubeRouter);
router.use(historyRouter);
router.use(dailyRouter);
router.use(eventsRouter);

export default router;
