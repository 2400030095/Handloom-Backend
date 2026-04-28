export function serializeDoc(doc) {
    return {
        id: doc.id,
        ...doc.data(),
    };
}
