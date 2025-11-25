const {getList,getListId,postList,putList,deleteList} =require("../controllers/todoController");
const express = require("express");
const router = express.Router();

router.get("/",getList);
router.get("/:id",getListId);
router.post("/postList",postList);
router.put("/:id",putList);
router.delete("/:id",deleteList);
 
module.exports = router;