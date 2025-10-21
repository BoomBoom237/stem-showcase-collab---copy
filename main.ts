namespace SpriteKind {
    export const character = SpriteKind.create()
}
scene.setBackgroundColor(13)
let Lip_w_Eyes = sprites.create(assets.image`lIp with eyes`, SpriteKind.Player)
let David_Da_Bink = sprites.create(assets.image`Mini David Da Bink`, SpriteKind.Player)
let Ember = sprites.create(assets.image`ember`, SpriteKind.Player)
tiles.placeOnTile(Lip_w_Eyes, tiles.getTileLocation(5, 6))
tiles.placeOnTile(David_Da_Bink, tiles.getTileLocation(9, 6))
tiles.placeOnTile(Ember, tiles.getTileLocation(1, 6))
let test_subject = sprites.create(assets.image`test subject`, SpriteKind.Player)
test_subject.setPosition(75, 39)
controller.moveSprite(test_subject)
scene.cameraFollowSprite(test_subject)
