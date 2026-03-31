import React from 'react';
import PropTypes from 'prop-types';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = { title: '', body: '' };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyInputHandler = this.onBodyInputHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    this.setState(() => ({ title: event.target.value }));
  }

  onBodyInputHandler(event) {
    this.setState(() => ({ body: event.target.innerHTML })); // innerHTML untuk ambil rich text
  }

  onSubmitEventHandler(event) {
    event.preventDefault();
    this.props.addNote(this.state);
  }

  render() {
    return (
      <form className="add-new-page__input" onSubmit={this.onSubmitEventHandler}>
        <input
          type="text"
          className="add-new-page__input__title"
          placeholder="Judul catatan"
          value={this.state.title}
          onChange={this.onTitleChangeEventHandler}
          required
        />
        <div
          className="add-new-page__input__body"
          data-placeholder="Sebenarnya saya adalah ...."
          contentEditable
          onInput={this.onBodyInputHandler}
        />
        <button type="submit" className="action">Simpan</button>
      </form>
    );
  }
}

NoteInput.propTypes = {
  addNote: PropTypes.func.isRequired,
};

export default NoteInput;