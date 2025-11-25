const Todo = require("../models/todoModel");

//lấy cả danh sách
const getList = async (req, res) => {
  try {
    const list = await Todo.find();

    if (!list) {
      return res.json({ message: "Todo list trống!!!" });
    }

    res.json(list);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Lỗi server", error: error.message });
  }
};

//lấy todo theo id
const getListId = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id); //req.params.id=== id client req

    if (todo === null) {
      return res.json({ message: "Không tìm thấy id!!!" });
    }

    return res.json({ todo });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Lỗi server", error: error.message });
  }
};

//thêm todo list POST
const postList = async (req, res) => {
  try {
    // 1. Lấy todo có numerical_order lớn nhất
    const lastTodo = await Todo.findOne().sort({ numerical_order: -1 }); // findOne(): Mặc định là document đầu tiên tìm được.  sort({ id: -1 }:sx theo chiều giảm dần

    // 2. Tạo id mới
    let newNumericalOrder;

    if (lastTodo) {
      // Nếu đã có todo trước đó → id mới = id cuối + 1
      newNumericalOrder = lastTodo.numerical_order + 1;
    } else {
      // Nếu chưa có todo nào → id đầu tiên = 1
      newNumericalOrder = 1;
    }

    // 3. Tạo todo mới
    const newTodo = new Todo({
      numerical_order: newNumericalOrder,
      note: req.body.note,
      status: req.body.status,
    });

    // 4. Lưu vào DB
    const savedTodo = await newTodo.save();

    // 5. Trả về kết quả
    return res.json({
      message: "Thêm todo thành công",
      data: savedTodo,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Lỗi server", error: error.message });
  }
};

//PUT
const putList = async (req, res) => {
  try {
    const updateList = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updateList) {
      return res.json({ message: "Không tìm thấy id!!!" });
    }
    res.json(updateList);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Lỗi server", error: error.message });
  }
};

const deleteList = async (req, res) => {
  try {
    const deleTodo = await Todo.findByIdAndDelete(req.params.id, req.body, {
      new: true,
    });
    if (!deleTodo) {
      return res.json({ message: "Không tìm thấy id!!!" });
    }
    res.json({ message: "Đã xóa thành công!" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Lỗi server", error: error.message });
  }
};

module.exports = { getList, getListId, postList, putList, deleteList };
