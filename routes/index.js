//1. 할일 추가  post  /tasks
//2. 할일 전체 조회  get  /tasks
//3. 할일 수정  put  /tasks/:id
//4. 할일 삭제  delete  /tasks/:id

const express = require("express");
const router = express.Router();

router.get("/tasks", 보여주는 함수 실행);
router.post("tasks", 할일 추가함수 실행);
router.put("tasks/:id", 할일 수정 코드 실행);
router.delete("tasks/:id", 할일 삭제 코드 실행);

module.exports = router;






// const express = require('express');

// const router = express.Router();

// const taskApi = require('./task.api');

// router.use('/tasks', taskApi);

// module.exports = router;