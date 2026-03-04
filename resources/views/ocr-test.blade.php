<!DOCTYPE html>
<html>
<head>
    <title>OCR Test</title>
</head>
<body>
    <h2>Upload Screenshot</h2>

    <form method="POST" enctype="multipart/form-data">
        @csrf
        <input type="file" name="image" required>
        <button type="submit">Process</button>
    </form>

    @isset($text)
        <h3>OCR Result:</h3>
        <pre>{{ $text }}</pre>
    @endisset
</body>
</html>