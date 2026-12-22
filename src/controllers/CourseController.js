import Course from "../models/Course.js";
import fileService from "../services/fileService.js";

class CourseController {
 async GetAll(req, res) {
    try {
      const courses = await Course.find();
      res.status(200).json(courses);
    } catch (err) {
      res.status(404).json("Ошибка при получении товаров: " + err);
    }
  }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const course = await Course.findById(id);
            res.status(200).json(course);
        } catch (err) {
            res.status(400).json("Ошибка при получении курса: " + err.message);
        }
    }

    async Create(req, res) {
        try {
            let filesPath = [];

            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);

                    if (!checkFile) {
                        return res.send("Ошибка при добавлении файлов: ", checkFile);
                    }

                    filesPath.push(checkFile);
                }
            }

            const { title, description, price, level } = req.body;
            const course = await Course.create({
                title, description, price, level, images: filesPath, userId: req.user._id
            });

            res.status(200).json(course);
        } catch (err) {
            res.status(400).json("Ошибка при создании курса: " + err.message)
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { title, description, price, level } = req.body;

            const course = await Course.findById(id);

            if (!course) {
                return res.status(404).json("Такого курса не существует!");
            }

            if (course.userId.toString() !== req.user._id.toString()) {
                return res.status(403).json("Вы не являетесь владельцем курса!");
            }

            const updatedCourse= await Course.findByIdAndUpdate(id, { title, description, price, level }, { new: true, runValidators: true });

            if (!updatedCourse) {
                return res.status(404).json("Такого курса не существует!");
            }

            res.status(200).json(updatedCourse);
        } catch (err) {
            res.status(400).json("Ошибка при обновлении курса: " + err.message);
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const course = await Course.findById(id);

            if (!course) {
                return res.status(404).json("Такого курса не существует!");
            }

            if (course.userId.toString() !== req.user._id.toString()) {
                return res.status(403).json("Вы не являетесь владельцем курса!");
            }

            const deletedCourse = await Course.findByIdAndDelete(id);

            if (!deletedCourse) {
                return res.status(404).json("Такого курса не существует!");
            }

            for (const image of deletedCourse.images) {
                await fileService.deleteFile(image);
            }

            res.status(200).json("Курс успешно удалён!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении курса: " + err.message);
        }
    }
}

export default new CourseController();