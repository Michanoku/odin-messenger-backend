# odin-messenger-backend
The Odin Project Messenger

## Planned Functionality

### Users

- Username, Email, Password, Status, Status Message, Friendslist, Blocklist ?

#### Considerations

What happens to messages of deleted users? Can users delete messages? What happens to messages deleted on one end but not on the other? What happens when one user blocks another user? 

### Group Chats

- Members, Members with priviliges

#### Considerations

How to add, remove users, who can add remove people? Do users have to join manually? How will it work? 

### Messages

- Message, Sender, Recipient, Replies, Reactions, (Other fields reserved for deletion?)

#### Considerations

Messages, allow editing or not? Allow deletion? Allow reacting with emojis, or replying? Will chats just be lists of messages between the parties queried and sorted by date latest first? Maybe use infinite scrolling to load more messages on the fly. 

### Images

- Image URL, Message

#### Considerations

Could be better to just add an image url field to message and require either the message field OR the image url field. Both can be provided or just one, but both can't be empty at the same time. Considering if this is better than making a new model.

