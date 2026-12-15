export class ForbiddenException extends Error {
    constructor(message: string = "Forbidden") {
        super(message);
        this.name = "ForbiddenException";
    }
}

export class BadRequestException extends Error {
    constructor(message: string = "Bad Request") {
        super(message);
        this.name = "BadRequestException";
    }
}

export class ConflictException extends Error {
    constructor(message: string = "Conflict") {
        super(message);
        this.name = "ConflictException";
    }
}

export class NotImplementedException extends Error {
    constructor(message: string = "NotImplemented") {
        super(message);
        this.name = "NotImplementedException";
    }
}