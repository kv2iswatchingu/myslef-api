
class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = 'NotFoundError';
    }
}

function sucessResponse(res, message, data, code) {
    res.status(code || 200).json({
        status: true, 
        message: message,
        data
    })
}


function failureResponse(res, error) {
    if(error.name == 'SequelizeValidationError'){
        const errors = error.errors.map(item => item.message);
        return res.status(400).json({
            status: false, 
            message: "Validation Error",
            errors
        })
    }
    if(error.name == 'NotFoundError'){
        return res.status(404).json({
            status: false, 
            message: error.message,
            error: [ error.message ]
        })
    }
    res.status(500).json({
        status: false, 
        message: error.message,
        error: [ error.message ]
    })
    
}

module.exports = {
    NotFoundError,
    sucessResponse,
    failureResponse
}  




// Date.prototype.format() = function () {
//     return `${this.year}-${this.month}-${this.day}`;
// }

