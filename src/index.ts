function putInArray<T>(value: T) {
    return [value]
}

// const arrayA = putInArray(5);
putInArray<string>("Number");
putInArray(true);
putInArray({
    title: "Task"
});