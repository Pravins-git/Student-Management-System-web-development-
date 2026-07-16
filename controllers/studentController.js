const Student = require('../models/Student');

// @desc    Get Dashboard Data
// @route   GET /
exports.getDashboard = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const activeStudents = await Student.countDocuments({ status: 'Active' });
        const inactiveStudents = await Student.countDocuments({ status: { $in: ['Inactive', 'Suspended'] } });
        
        const departmentCounts = await Student.aggregate([
            { $group: { _id: '$department', count: { $sum: 1 } } }
        ]);
        
        const recentAdmissions = await Student.find()
            .sort({ admissionDate: -1 })
            .limit(5);

        res.render('index', {
            title: 'Dashboard - Student Management System',
            totalStudents,
            activeStudents,
            inactiveStudents,
            departments: departmentCounts.length,
            recentAdmissions,
            messages: req.query.msg ? [req.query.msg] : []
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('500', { title: 'Server Error' });
    }
};

// @desc    Get Students List (with search, filter, sort, pagination)
// @route   GET /students
exports.getStudents = async (req, res) => {
    try {
        let query = {};
        
        // Search
        if (req.query.search) {
            const searchRegex = new RegExp(req.query.search, 'i');
            query.$or = [
                { studentId: searchRegex },
                { firstName: searchRegex },
                { lastName: searchRegex },
                { email: searchRegex },
                { department: searchRegex },
                { phone: searchRegex }
            ];
        }

        // Filters
        if (req.query.department) query.department = req.query.department;
        if (req.query.year) query.year = req.query.year;
        if (req.query.gender) query.gender = req.query.gender;
        if (req.query.status) query.status = req.query.status;

        // Sorting
        let sort = { createdAt: -1 }; // Default sort
        if (req.query.sort) {
            const sortParts = req.query.sort.split(':');
            sort = { [sortParts[0]]: sortParts[1] === 'desc' ? -1 : 1 };
        }

        // Pagination
        const page = parseInt(req.query.page, 10) || 1;
        const limit = 10;
        const startIndex = (page - 1) * limit;
        
        const total = await Student.countDocuments(query);
        const totalPages = Math.ceil(total / limit);

        const students = await Student.find(query)
            .sort(sort)
            .skip(startIndex)
            .limit(limit);

        res.render('students', {
            title: 'Students List - Student Management System',
            students,
            currentPage: page,
            totalPages,
            totalStudents: total,
            searchQuery: req.query.search || '',
            filters: req.query,
            messages: req.query.msg ? [req.query.msg] : []
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('500', { title: 'Server Error' });
    }
};

// @desc    Show Add Student Form
// @route   GET /students/new
exports.getAddStudent = (req, res) => {
    res.render('addStudent', { 
        title: 'Add New Student',
        student: {}, // Pass empty student for EJS form values
        errors: [],
        messages: []
    });
};

// @desc    Create Student
// @route   POST /students
exports.postAddStudent = async (req, res) => {
    try {
        // Simple check for duplicate email or ID (Schema validates this too)
        const exists = await Student.findOne({ 
            $or: [{ email: req.body.email }, { studentId: req.body.studentId }] 
        });

        if (exists) {
            return res.render('addStudent', {
                title: 'Add New Student',
                student: req.body,
                errors: ['Student with this Email or ID already exists.'],
                messages: []
            });
        }

        const newStudent = new Student(req.body);
        await newStudent.save();
        
        res.redirect('/students?msg=Student Added Successfully');
    } catch (error) {
        console.error(error);
        let errors = [];
        if (error.name === 'ValidationError') {
            errors = Object.values(error.errors).map(val => val.message);
        } else {
            errors = ['An error occurred while adding the student.'];
        }
        res.render('addStudent', {
            title: 'Add New Student',
            student: req.body,
            errors,
            messages: []
        });
    }
};

// @desc    View Single Student
// @route   GET /students/:id
exports.getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).render('404', { title: 'Student Not Found' });
        }
        res.render('viewStudent', {
            title: `View Student - ${student.firstName}`,
            student,
            messages: req.query.msg ? [req.query.msg] : []
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('500', { title: 'Server Error' });
    }
};

// @desc    Show Edit Student Form
// @route   GET /students/edit/:id
exports.getEditStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).render('404', { title: 'Student Not Found' });
        }
        res.render('editStudent', {
            title: `Edit Student - ${student.firstName}`,
            student,
            errors: [],
            messages: []
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('500', { title: 'Server Error' });
    }
};

// @desc    Update Student
// @route   PUT /students/:id
exports.putEditStudent = async (req, res) => {
    try {
        let student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).render('404', { title: 'Student Not Found' });
        }

        // Check duplicates if changing email or ID
        const exists = await Student.findOne({ 
            _id: { $ne: req.params.id },
            $or: [{ email: req.body.email }, { studentId: req.body.studentId }] 
        });

        if (exists) {
            return res.render('editStudent', {
                title: `Edit Student - ${req.body.firstName}`,
                student: { ...req.body, _id: req.params.id },
                errors: ['Another student with this Email or ID already exists.'],
                messages: []
            });
        }

        student = await Student.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.redirect(`/students/${req.params.id}?msg=Student Updated Successfully`);
    } catch (error) {
        console.error(error);
        let errors = [];
        if (error.name === 'ValidationError') {
            errors = Object.values(error.errors).map(val => val.message);
        } else {
            errors = ['An error occurred while updating the student.'];
        }
        res.render('editStudent', {
            title: `Edit Student - ${req.body.firstName}`,
            student: { ...req.body, _id: req.params.id },
            errors,
            messages: []
        });
    }
};

// @desc    Delete Student
// @route   DELETE /students/:id
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/students?msg=Student Deleted Successfully');
    } catch (error) {
        console.error(error);
        res.status(500).render('500', { title: 'Server Error' });
    }
};
