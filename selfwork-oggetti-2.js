let agenda = {
  contatti: [
    { nome: 'Nicola', telefono: '3331111111' },
    { nome: 'Lorenzo', telefono: '3332222222' },
    { nome: 'Paola', telefono: '3333333333' },
    { nome: 'Jenny', telefono: '3334444444' }
  ],

  // Mostra tutti i contatti
  mostraContatti: function () {
    console.log('Lista contatti:');
    this.contatti.forEach(contatto => {
      console.log(contatto.nome + ': ' + contatto.telefono);
    });
  },

  // Mostra un singolo contatto
  mostraContatto: function (nome) {
    let contatto = this.contatti.find(c => c.nome === nome);

    if (contatto) {
      console.log(contatto.nome + ': ' + contatto.telefono);
    } else {
      console.log('Contatto non trovato');
    }
  },

  // Aggiunge un nuovo contatto
  aggiungiContatto: function (nome, telefono) {
    this.contatti.push({ nome: nome, telefono: telefono });
    console.log('Contatto aggiunto');
  },

  // Elimina un contatto
  eliminaContatto: function (nome) {
    let indice = this.contatti.findIndex(c => c.nome === nome);

    if (indice !== -1) {
      this.contatti.splice(indice, 1);
      console.log('Contatto eliminato');
    } else {
      console.log('Contatto non trovato');
    }
  },

  // Modifica un contatto esistente
  modificaContatto: function (nome, nuovoTelefono) {
    let contatto = this.contatti.find(c => c.nome === nome);

    if (contatto) {
      contatto.telefono = nuovoTelefono;
      console.log('Contatto modificato');
    } else {
      console.log('Contatto non trovato');
    }
  }
};
