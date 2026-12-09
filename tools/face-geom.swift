// face-geom: print the geometry a biometric crop needs, as JSON, using Apple Vision.
// Usage: face-geom <image>
// Output (pixel coordinates, origin top-left): chin_y, eye_y, face_cx, face box.
// Build: swiftc -O -o tools/face-geom tools/face-geom.swift -framework Vision -framework AppKit
import AppKit
import Vision

guard CommandLine.arguments.count >= 2 else {
    fputs("Usage: face-geom <image>\n", stderr)
    exit(2)
}
guard let img = NSImage(contentsOfFile: CommandLine.arguments[1]),
      let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    fputs("cannot read image\n", stderr)
    exit(1)
}
let w = Double(cg.width), h = Double(cg.height)
let req = VNDetectFaceLandmarksRequest()
try VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
guard let faces = req.results, faces.count == 1, let face = faces.first,
      let lm = face.landmarks, let contour = lm.faceContour,
      let le = lm.leftPupil ?? lm.leftEye, let re = lm.rightPupil ?? lm.rightEye else {
    fputs("need exactly one face with landmarks, found \(req.results?.count ?? 0)\n", stderr)
    exit(1)
}
func pts(_ r: VNFaceLandmarkRegion2D) -> [CGPoint] {
    r.pointsInImage(imageSize: CGSize(width: w, height: h)).map { CGPoint(x: $0.x, y: h - $0.y) }
}
let chin = pts(contour).map { $0.y }.max()!
let eyes = pts(le) + pts(re)
let eyeY = eyes.map { $0.y }.reduce(0, +) / Double(eyes.count)
let eyeX = eyes.map { $0.x }.reduce(0, +) / Double(eyes.count)
let b = face.boundingBox
let out: [String: Double] = [
    "width": w, "height": h, "chin_y": chin, "eye_y": eyeY, "face_cx": eyeX,
    "box_x": b.minX * w, "box_y": (1 - b.maxY) * h, "box_w": b.width * w, "box_h": b.height * h,
]
let data = try JSONSerialization.data(withJSONObject: out, options: [.sortedKeys])
print(String(data: data, encoding: .utf8)!)
