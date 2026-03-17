type LiteralType = "idle" | "loading" | "success" | "error";

type ApiResponse<T> = {
    status: LiteralType;
    data?: T;
    errorMessage?: string
}

const successResponse: ApiResponse<{
    name: string
}> = {
    status: "success",
    data: {
        name: "TypesScript",
    }
}

const errorResponse: ApiResponse<any> = {
    status: "error",
    errorMessage: "Something went wrong"
}

console.log(successResponse);
console.log(errorResponse);