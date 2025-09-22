const express = require('express');
const router = express.Router();

// 할일 목록 가져오기
router.get('/', (req, res) => {
    res.send('할일 목록');
});

// 할일 추가하기
router.post('/', (req, res) => {
    res.send('할일 추가');
});

// 할일 수정하기
router.put('/:id', (req, res) => {
    res.send(`할일 수정: ${req.params.id}`);
});

// 할일 삭제하기
router.delete('/:id', (req, res) => {
    res.send(`할일 삭제: ${req.params.id}`);
});

module.exports = router;